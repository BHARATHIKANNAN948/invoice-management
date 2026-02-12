import React, { useState } from "react";
import LogoImg from "../../assets/images/logos/billing-logo.png";
import { Link, useNavigate } from "react-router-dom";
import LoginAPI from "../../api/LoginApi";
import { toast } from "react-toastify";
import './index.css'

function Login_Component() {

  const [showPassword, setShowPassword] = useState(false);
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [submit, setSubmit] = useState(false);
  const navigate = useNavigate();
  const adminLogin = async (e) => {
    e.preventDefault();
    setSubmit(true);

    // Simple validation
    if (!userName.trim() || !password.trim()) {
      // toast.error('Please fill in all required fields.');
      return;
    }

    setLoading(true);

    const apiData = {
      loginType: 'admin',
      user_name: userName.trim(),
      password: password,
    };

    try {
      const responseData = await LoginAPI.signInAPI(apiData);

      if (responseData.apiStatus?.code == '200') {
        const userDetail = responseData?.responseData?.userDetail?.userName;
        console.log(userDetail);



        localStorage.setItem('userName', userDetail || '');
        localStorage.setItem('roleName', userDetail?.roles?.roleName || '');
        localStorage.setItem('userToken', responseData.responseData?.token || '');
        localStorage.setItem('studentloginid', userDetail?.id || '');

        toast.success(responseData.apiStatus.message || 'Login successful!');
        navigate('/dashboard');
      } else {
        toast.error(responseData.apiStatus?.message || 'Login failed!');
      }
    } catch (error) {
      console.error('Error during login:', error);
      toast.error('An error occurred during login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        class="page-wrapper"
        id="main-wrapper"
        data-layout="vertical"
        data-navbarbg="skin6"
        data-sidebartype="full"
        data-sidebar-position="fixed"
        data-header-position="fixed"
      >
        <div class="position-relative overflow-hidden text-bg-light min-vh-100 d-flex align-items-center justify-content-center">
          <div class="d-flex align-items-center justify-content-center w-100">
            <div class="row justify-content-center w-100">
              <div class="col-md-8 col-lg-6 col-xxl-3">
                <div class="card mb-0">
                  <div class="card-body">
                    <a
                      href="#"
                      class="text-nowrap logo-img text-center d-block py-3 w-100"
                    >
                      <img src={LogoImg} alt="" style={{ width: "87%" }} />
                    </a>
                    <form>
                      <div class="mb-3 text-start">
                        <label for="exampleInputEmail1" class="form-label">
                          Username
                        </label>
                        <input
                          type="email"
                          class="form-control"
                          id="exampleInputEmail1"
                          aria-describedby="emailHelp"
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                          style={submit && userName.length === 0 ? { borderColor: 'red' } : {}}
                        />
                        {submit && userName.length === 0 && (
                          <div className="text-danger">Username is required</div>
                        )}
                      </div>
                      <div class="mb-4 text-start">
                        <label for="exampleInputPassword1" class="form-label">
                          Password
                        </label>
                        <div className="password-input-wrapper position-relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            class="form-control"
                            id="exampleInputPassword1"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={submit && password.length === 0 ? { borderColor: 'red' } : {}}
                          />
                          <span
                            className="toggle-password position-absolute end-0 top-50 translate-middle-y me-3"
                            onClick={() => setShowPassword(!showPassword)}
                            style={{ cursor: 'pointer' }}
                          >
                            <i className={`fa ${showPassword ? 'fa-eye-slash' : 'fa-eye login-eye'}`} />
                          </span>
                        </div>
                        {submit && password.length === 0 && <div className="text-danger">Password is required</div>}

                      </div>

                      {/* <div class="d-flex align-items-center justify-content-between mb-4">
                        <div class="form-check">
                          <input
                            class="form-check-input primary"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked"
                            checked
                          />
                          <label
                            class="form-check-label text-dark"
                            for="flexCheckChecked"
                          >
                            Remeber this Device
                          </label>
                        </div>
                        <a class="text-primary fw-bold" href="./index.html">
                          Forgot Password ?
                        </a>
                      </div> */}
                      <Link to={'/dashboard'}
                        onClick={adminLogin}
                        class="btn btn-primary w-100 py-8 fs-4 mb-4 rounded-2"
                      >
                        {loading ? 'Signing in...' : 'Sign In'}
                      </Link>
                      {/* <div class="d-flex align-items-center justify-content-center">
                        <p class="fs-4 mb-0 fw-bold">New to MaterialM?</p>
                        <a
                          class="text-primary fw-bold ms-2"
                          href="./authentication-register.html"
                        >
                          Create an account
                        </a>
                      </div> */}
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login_Component;