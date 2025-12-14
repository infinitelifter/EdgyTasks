const getInitials = (firstName?: string, lastName?: string): string => {
  const initials = [firstName, lastName]
    .map(v => v?.trim()?.[0]?.toUpperCase() ?? '')
    .join('');

  return initials || '?';
};

export default getInitials;
export { getInitials };
