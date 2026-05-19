import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {

  const navigate = useNavigate();

  const [form,setForm] = useState({
    name:"",
    email:"",
    password:"",
    confirm:""
  });

  const [passwordError,setPasswordError] = useState("");

  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const validatePassword = (value)=>{

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

    if(!passwordRegex.test(value)){
      setPasswordError("Password must contain letters and numbers (min 8 characters)");
    }else{
      setPasswordError("");
    }
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (passwordError) {
    alert("Please enter a valid password.");
    return;
  }

  if (form.password !== form.confirm) {
    alert("Passwords do not match");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        password: form.password,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Registered Successfully!");
      navigate("/");
    } else {
      alert(data.msg);
    }
  } catch (err) {
    alert("Server error");
  }
};

  return (

    <div style={styles.wrapper}>

      <div style={styles.card}>

        <h1 style={styles.title}>CodeJudge</h1>

        <p style={styles.subtitle}>Create your account 🚀</p>

        <form onSubmit={handleSubmit}>

          <input
          type="text"
          name="name"
          placeholder="Full Name"
          style={styles.input}
          onChange={handleChange}
          required
          />

          <input
          type="email"
          name="email"
          placeholder="Email"
          style={styles.input}
          onChange={handleChange}
          required
          />

          <input
          type="password"
          name="password"
          placeholder="Password"
          style={styles.input}
          onChange={(e)=>{
            handleChange(e);
            validatePassword(e.target.value);
          }}
          required
          />

          {passwordError && (
            <p style={styles.errorText}>
              {passwordError}
            </p>
          )}

          <input
          type="password"
          name="confirm"
          placeholder="Confirm Password"
          style={styles.input}
          onChange={handleChange}
          required
          />

          <button style={styles.button}>
            Register
          </button>

        </form>

        <p style={styles.bottomText}>
          Already have an account?{" "}
          <span
          style={styles.link}
          onClick={()=>navigate("/")}>
          Login
          </span>
        </p>

      </div>

    </div>

  );
}

const styles={

wrapper:{
background:"#f1f5f9",
height:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
fontFamily:"Inter, sans-serif"
},

card:{
background:"white",
padding:"40px",
borderRadius:"10px",
width:"380px",
textAlign:"center",
boxShadow:"0 5px 20px rgba(0,0,0,0.08)"
},

title:{
color:"#2563eb",
marginBottom:"10px"
},

subtitle:{
color:"#64748b",
marginBottom:"20px"
},

input:{
width:"100%",
padding:"12px",
marginBottom:"15px",
border:"1px solid #cbd5f5",
borderRadius:"8px",
fontSize:"14px"
},

button:{
width:"100%",
padding:"12px",
background:"#15803d",
border:"none",
color:"white",
borderRadius:"8px",
fontWeight:"600",
cursor:"pointer"
},

errorText:{
color:"red",
fontSize:"12px",
marginTop:"-10px",
marginBottom:"10px",
textAlign:"left"
},

bottomText:{
marginTop:"20px",
color:"#64748b"
},

link:{
color:"#2563eb",
cursor:"pointer",
fontWeight:"500"
}

};

