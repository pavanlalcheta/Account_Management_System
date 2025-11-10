import Footer from "./Footer"
import Header from "./Header"
import Login from "./Login"
import Register from "./Register"
import Account from "./Account"
import { useState } from "react"
function App() 
{
  const [page,setPage] = useState('login')
  const [user,setUser] = useState(null) 
  console.log(page)
  function handleLogin(email,password)
  {
    if(user && user.email === email && user.password === password)
    {
      setPage('account')
    }
    else
    {
      alert("Invalid Credentials or User Not Registerd")
    }
  }

  function handleRegister(name,email,password)
  {
    setUser({name,email,password})
    alert("Register Successfull...!")
    setPage('login')
  }
  function handleUpdate(newName,newEmail)
  {
    setUser({...user,name:newName,email:newEmail})
    alert('Updated Successfully...!')
  }
  return (
    <>

      <Header/>
      <div className="container mt-5">
        {page === 'login' && (
          <Login onLogin={handleLogin} goToRegister={()=>setPage('register')}/>
        )}
        {page == 'register' && (
          <Register onRegister={handleRegister} goToLogin={()=>setPage('login')} />
        )}
        {page === 'account' && (
          <Account user={user} onUpdate={handleUpdate} onLogout={()=>setPage('login')} />
        )}
      </div>
      <Footer/>
    </>
  )
}

export default App
