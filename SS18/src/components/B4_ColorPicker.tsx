import React, { useCallback, useState, type ChangeEvent } from 'react'

function B4_ColorPicker() {
    const [color, setColor] = useState("");
    const handleChangeColor = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        setColor(e.target.value);
    }, []);
  return (
    <div>
        <label htmlFor="">Mẫu người dùng chọn: {" "}</label>
        <input type="color" value={color} onChange={handleChangeColor}/>
        <div>
            <p>Màu hiển thị: </p>
            <div style={{width:"150px", height:"150px", backgroundColor:color}}></div>
        </div>
    </div>
  )
}
export default B4_ColorPicker