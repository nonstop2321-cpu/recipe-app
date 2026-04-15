function TeamCard({ user }) {
  return (
    <div className="user-card">
      <img className="user-card__photo" src={user.photo} alt={user.name} />

      <h3 className="user-card__name">{user.name}</h3>

      <p className="user-card__info">
        {user.position}
        <br />
        {user.email}
        <br />
        {user.phone}
      </p>
    </div>
  );
}

export default TeamCard;