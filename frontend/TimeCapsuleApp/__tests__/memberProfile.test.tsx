import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { CapsuleProvider } from '../src/context/CapsuleContext';
import { MemberProfileScreen } from '../src/screens/ProfileScreen';

// Run the screen's focus callback on mount without setting up a navigation stack.
jest.mock('@react-navigation/native', () => ({
  useFocusEffect: (callback: () => void) => {
    require('react').useEffect(callback, [callback]);
  },
}));
jest.mock('../src/services/authStorage', () => ({
  getAuthToken: async () => 'token',
}));

const person = { id: '20', name: 'Ellie', bio: 'Photographer', relationship: 'none' };
// Both the profile owner and the logged-in user belong to this capsule
const matchingCapsule = {
  id: '1',
  title: 'Summer Trip',
  description: 'Private capsule description',
  opensAt: '2099-01-01',
  createdBy: '20',
  members: [{ id: '20', name: 'Ellie' }, { id: '10', name: 'Me' }],
};
// This capsule tests whether the profile filters out capsules shared with other members
const reeseCapsule = {
  ...matchingCapsule,
  id: '2',
  title: 'Reese’s Capsule',
  createdBy: '10',
  members: [{ id: '30', name: 'Reese' }],
};

async function renderProfile(capsules: (typeof matchingCapsule)[]) {
  // Use the real capsule provider with mock responses for loading capsules and sending a request.
  jest.spyOn(globalThis, 'fetch').mockImplementation(async url => ({
    ok: true,
    json: async () => String(url).endsWith('/api/capsules')
      ? { capsules }
      : { relationship: 'outgoing' },
  }) as Response);
  const navigation = { goBack: jest.fn(), push: jest.fn() };
  await render(
    <CapsuleProvider>
      <MemberProfileScreen navigation={navigation} route={{ params: { person } }} />
    </CapsuleProvider>,
  );
  return navigation;
}

afterEach(() => jest.restoreAllMocks());

test('shows titles for shared capsules and links to messaging and friend requests', async () => {
  const navigation = await renderProfile([matchingCapsule, reeseCapsule]);
  // The profile shows the shared count and title while keeping capsule details private
  expect(await screen.findByText('1 shared capsule')).toBeTruthy();
  expect(screen.getByText('Summer Trip')).toBeTruthy();
  expect(screen.queryByText(reeseCapsule.title)).toBeNull();
  expect(screen.queryByText('Private capsule description')).toBeNull();

  // Verify that both actions target the member whose profile is open
  await fireEvent.press(screen.getByRole('button', { name: 'Message' }));
  expect(navigation.push).toHaveBeenCalledWith('DMs', { recipient: { id: '20', name: 'Ellie' } });
  await fireEvent.press(screen.getByRole('button', { name: 'Add friend' }));
  expect(await screen.findByText('Request sent')).toBeTruthy();
  expect(globalThis.fetch).toHaveBeenCalledWith(
    expect.stringContaining('/api/friends/requests/20'),
    expect.objectContaining({ method: 'POST' }),
  );
});

test('shows an empty state when no capsules include this member', async () => {
  // Verify that the profile shows the empty state when the members share zero capsules
  await renderProfile([reeseCapsule]);
  expect(await screen.findByText('No shared capsules with Ellie yet.')).toBeTruthy();
  expect(screen.getByText('0 shared capsules')).toBeTruthy();
});

test('loads the member’s bio and friend status when opened from a chat', async () => {
  jest.spyOn(globalThis, 'fetch').mockImplementation(async url => ({
    ok: true,
    json: async () => String(url).endsWith('/api/friends/users')
      ? { users: [{ ...person, relationship: 'outgoing' }] }
      : { capsules: [matchingCapsule] },
  }) as Response);
  const navigation = { goBack: jest.fn(), push: jest.fn() };
  await render(
    <CapsuleProvider>
      <MemberProfileScreen
        navigation={navigation}
        route={{ params: { conversationMemberId: person.id } }}
      />
    </CapsuleProvider>,
  );

  expect(await screen.findByText(person.bio)).toBeTruthy();
  expect(screen.getByText('Request sent')).toBeTruthy();
  expect(await screen.findByText(matchingCapsule.title)).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: 'Message' }));
  expect(navigation.goBack).toHaveBeenCalledTimes(1);
  expect(navigation.push).not.toHaveBeenCalled();
});
