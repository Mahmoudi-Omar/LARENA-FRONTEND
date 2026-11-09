export const filterByFullName = (member, term) => {
  if (!term) return true;
  const fuulName = `${member.firstName} ${member.lastName}`.toLowerCase();
  return fuulName.includes(term.toLowerCase());
};

export const filterBySport = (member, sport) => {
  if (!sport) {
    return true;
  }
  return member.sport === sport;
};

export const filterByStatus = (member, status) => {
  if (!status) return true;
  return member.status === status;
};

export const filterMembers = (members, term, selectedSport, selectedStatus, showDraft) => {
  return members.filter(
    (member) =>
      filterByFullName(member, term) &&
      filterBySport(member, selectedSport) &&
      filterByStatus(member, selectedStatus) &&
      (showDraft ? true : member.status !== "In Draft")
  );
};
