import React, { useContext } from 'react'
import ProfileImg from '../../assets/images/profile/user-1.jpg';
import { SidebarContext } from './SidebarContext';
import LoginAPI from '../../api/LoginApi';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const { setIsSidebarOpen } = useContext(SidebarContext);

  const navigate=useNavigate();

const handleLogout = async () => {
  try {
    // Call logout API
    const response = await LoginAPI.signOutAPI();

    // Check if API returned success
    if (response?.apiStatus?.code == "200") {
      // Clear storage
      toast(response?.apiStatus?.message)
      localStorage.clear();

      navigate('/');
    } else {
       toast(response?.apiStatus?.message)
      console.log("Logout failed:", response?.apiStatus?.message);
      // Optional: show toast to user
    }
  } catch (err) {
    console.log("Logout error:", err);
  }
};

  return (
    <>
      <header class="app-header" style={{ top: 0 }}>
        <nav class="navbar navbar-expand-lg navbar-light">
          <ul class="navbar-nav">
            <li className="nav-item d-block d-xl-none">
              <button
                type="button"
                className="nav-link sidebartoggler btn btn-link p-0"
                onClick={() => setIsSidebarOpen(true)}
              >
                <i className="ti ti-menu-2"></i>
              </button>
            </li>
            {/* <li class="nav-item dropdown">
              <a class="nav-link " href="javascript:void(0)" id="drop1" data-bs-toggle="dropdown" aria-expanded="false">
                <i class="ti ti-bell"></i>
                <div class="notification bg-primary rounded-circle"></div>
              </a>
              <div class="dropdown-menu dropdown-menu-animate-up" aria-labelledby="drop1">
                <div class="message-body">
                  <a href="javascript:void(0)" class="dropdown-item">
                    Item 1
                  </a>
                  <a href="javascript:void(0)" class="dropdown-item">
                    Item 2
                  </a>
                </div>
              </div>
            </li> */}
          </ul>
          <div class="navbar-collapse justify-content-end px-0" id="navbarNav">
            <ul class="navbar-nav flex-row ms-auto align-items-center justify-content-end">

              <li className="nav-item dropdown">
                <a
                  className="nav-link"
                  href="#"
                  id="drop2"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <img
                    src={ProfileImg}
                    alt="profile"
                    width="35"
                    height="35"
                    className="rounded-circle"
                  />
                </a>

                <div
                  className="dropdown-menu dropdown-menu-end dropdown-menu-animate-up"
                  aria-labelledby="drop2"
                >
                  <div className="message-body">
                    {/* <a href="#" className="d-flex align-items-center gap-2 dropdown-item">
                      <i className="ti ti-user fs-6"></i>
                      <p className="mb-0 fs-3">My Profile</p>
                    </a>

                    <a href="#" className="d-flex align-items-center gap-2 dropdown-item">
                      <i className="ti ti-mail fs-6"></i>
                      <p className="mb-0 fs-3">My Account</p>
                    </a>

                    <a href="#" className="d-flex align-items-center gap-2 dropdown-item">
                      <i className="ti ti-list-check fs-6"></i>
                      <p className="mb-0 fs-3">My Task</p>
                    </a> */}

                    <Link
                      to="#"
                      onClick={handleLogout}
                      className="btn btn-outline-primary mx-3 mt-2 d-block"
                    >
                      Logout
                    </Link>
                  </div>
                </div>
              </li>

            </ul>
          </div>
        </nav>
      </header>
    </>
  )
}

export default Navbar;