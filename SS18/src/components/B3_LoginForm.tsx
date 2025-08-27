import React, { useCallback, useState } from 'react'

function B3_LoginForm() {
    const [formData, setFormData] = useState({ email:"", password:"" })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target; 
        setFormData((pre) => ({
            ...pre,
            [name]: value,
        }))
    }

    const handleSubmit = useCallback(
        (e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            console.log(formData);
        }, [formData]
    )
  return (
    <div>
        <form action="" onSubmit={handleSubmit}>
            <div>
                <label htmlFor="">Email</label> <br />
                <input type="text" name='email' value={formData.email} onChange={handleChange} placeholder='Email'/> <br />
            </div>
            <div>
                <label htmlFor="">Password</label> <br />
                <input type="text" name='password' value={formData.password} onChange={handleChange} placeholder='Password'/>
            </div>
            <button type='submit'>Submit</button>
        </form>

    </div>
  )
}

export default B3_LoginForm