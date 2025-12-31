import { useState } from "react";
import { useParking } from "../../context/ParkingContext";

const RegisterMode = () => {
  const {fetchRegisterMode} = useParking();
  const [form, setForm] = useState({
    carNum :'',
    ownerName :'',
    phone :'',
    type :'VISITOR',
  })

  const handleChange= (e) => {
    const item = {...form, [e.target.name]:e.target.value}
    setForm(item)
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    fetchRegisterMode(form)
  };

  return (
    <form className="register-mode" onSubmit={handleSubmit}>
      <h3>차량 등록</h3>
      <div>
      <input 
        name="carNum"
        placeholder="차량번호 (예 : 12가3456)"
        value={form.carNum}
        onChange={handleChange}
        type="text"  />

      <input
        name="ownerName"
        placeholder="이름"
        value={form.ownerName}
        onChange={handleChange}/>

      <input
        name="phone"
        placeholder="연락처"
        value={form.phone}
        onChange={handleChange}/>

        <select 
          name="type"
          value={form.type}
          onChange={handleChange} >
            <option value="VISITOR">1일권</option>
            <option value="SEASON">정기권 </option>
        </select>

        <button type="submit">등록</button>
      </div>

    </form>
  )
}

export default RegisterMode