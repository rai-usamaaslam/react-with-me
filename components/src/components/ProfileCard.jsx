const ProfileCard = () => {
  return (
    <div className="profile-card">
      <img
        src="https://i.pravatar.cc/150?img=12"
        alt="User"
        className="profile-image"
      />

      <h2>Usama Aslam</h2>

      <p className="job">Frontend Developer</p>

      <p className="bio">
        I am a frontend developer who loves building modern web applications.
      </p>

      <button>View Profile</button>
    </div>
  );
}

export default ProfileCard;