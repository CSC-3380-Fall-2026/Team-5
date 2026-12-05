import { API_BASE_URL } from './api';
import { getAuthToken } from './authStorage';

export type Person = {
  id: string;
  name: string;
  bio: string | null;
  relationship: 'none' | 'incoming' | 'outgoing' | 'friends';
};

export async function getPeople(): Promise<Person[]> {
  const token = await getAuthToken();
  if (!token) throw new Error('Please log in again to view people.');

  const response = await fetch(`${API_BASE_URL}/api/friends/users`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });
  const data = await readFriendResponse(response);
  if (!response.ok) throw new Error(data.error || 'Unable to load people.');
  return Array.isArray(data.users) ? data.users : [];
}

// An older running backend returns an HTML 404 page for the new friend routes
export async function readFriendResponse(response: Response) {
  if (response.status === 404) {
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new Error('The running server does not have the Friends feature. Restart the backend, then tap Try again.');
    }
  }
  try {
    return await response.json();
  } catch {
    throw new Error('The server returned an unexpected response. Check that the app is connected to the Time Capsule backend.');
  }
}

export async function updateFriendRequest(
  personId: string,
  action?: 'accept' | 'decline',
): Promise<Person['relationship']> {
  const token = await getAuthToken();
  if (!token) throw new Error('Please log in again to send friend requests.');
  const response = await fetch(
    API_BASE_URL + '/api/friends/requests/' + personId,
    {
      method: action ? 'PATCH' : 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json',
      },
      ...(action ? {body: JSON.stringify({action})} : {}),
    },
  );
  const data = await readFriendResponse(response);
  if (!response.ok) throw new Error(data.error || 'Unable to update friend request.');
  return data.relationship;
}
