import { useAuth } from '../context/AuthContext';
import { HiOutlineUser, HiOutlineMail, HiOutlineCalendar } from 'react-icons/hi';

const Profile = () => {
  const { user } = useAuth();

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1>Profile</h1>
        <p className="page-subtitle">Your account information</p>
      </div>

      <div className="profile-card">
        <div className="profile-avatar-large">
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>

        <div className="profile-details">
          <div className="profile-field">
            <div className="profile-field-icon">
              <HiOutlineUser size={20} />
            </div>
            <div>
              <p className="profile-field-label">Full Name</p>
              <p className="profile-field-value">{user?.name || 'N/A'}</p>
            </div>
          </div>

          <div className="profile-field">
            <div className="profile-field-icon">
              <HiOutlineMail size={20} />
            </div>
            <div>
              <p className="profile-field-label">Email Address</p>
              <p className="profile-field-value">{user?.email || 'N/A'}</p>
            </div>
          </div>

          <div className="profile-field">
            <div className="profile-field-icon">
              <HiOutlineCalendar size={20} />
            </div>
            <div>
              <p className="profile-field-label">Member Since</p>
              <p className="profile-field-value">
                {formatDate(user?.createdAt)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
