import "../Style/style.css"
export default function StudentLogin() {
  return (
    <>
      <div className="login-container">
        <div className="login-form">

            <form>
            <div className="m-3">
              <div className="text-center h3">Student Login</div>

              <div className="d-flex gap-3 mt-3">
                <label htmlFor="sname" className="form-label">Username</label>
                <input type="text" className="form-control" id="sname" name="sname" />
              </div>

              <div className="d-flex gap-3 mt-3">
                <label htmlFor="spassword" className="form-label">Password</label>
                <input type="password" className="form-control" id="spassword" name="spassword"/>
              </div>

              <div className="mt-3">
                <button type="submit" className="btn btn-primary">
                  Login
                </button>
              </div>
            </div>
          </form>

        </div>
          
      </div>
    </>
  );
}
