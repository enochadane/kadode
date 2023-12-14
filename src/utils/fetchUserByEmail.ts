export const fetchUserByEmail = async (email: string) => {
  const response = await fetch(`/api/users?email=${email}`);
  const userData = await response.json();
  const { user } = userData;
  return user;
};
