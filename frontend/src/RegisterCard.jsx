import './index.css';

function RegisterCard(){
    return(
        <div className="register-card">
            <p>Register</p>
            <input className="username-input" type="text" placeholder="Username"></input>
            <input className="password-input" type="password" placeholder="Password"></input>
            <button className="register-btn">Register</button>
        </div>
    );
}

export default RegisterCard