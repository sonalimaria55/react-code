
import React, { useState } from 'react'
import axios from 'axios'

export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    function handleLogin(e) {
        e.preventDefault()
        console.log(email, password)
        axios.post("api",{email,password})
        .then((res)=>{
            console.log(res)
        })
        setEmail("")
        setPassword("")
    }
    return (
        <div>
            <form onSubmit={handleLogin} className='form-container'>
                <div className='form-field'>
                    <label htmlFor="">Email</label>
                    <input
                        type="email"
                        placeholder='enter email'
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className='form-field'>
                    <label htmlFor="">password</label>
                    <input type="password"

                        name='password'
                        value={password}
                        placeholder='Enter password'
                        onChange={(e) => setPassword(e.target.value)} />

</div>
                <button>Submit</button>
            </form>
        </div>
    )
}
