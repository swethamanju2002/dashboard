import { collection ,getDocs} from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {db} from "./firebase";
import './dashboard.css';

const App = () => {
  const [interns,setinterns] = useState([]);
   useEffect(() => {
    const fetchData = async () => {
      const interncollection = collection(db, "interns");
      const Snapshot = await getDocs(interncollection);
      const data = Snapshot.docs.map((doc) => doc.data());
      setinterns(data);

    };
    fetchData();
   },[]);
  return (
    <div>
      <h1>Intern List</h1>
      {interns.map((intern,index) => (
        <div key={index}>
          <p>Name: {intern.name}</p>
          <p>Referral Code: {intern.referralCode}</p>
          <p>Total Donation: {intern.TotalDonation}</p>
        </div>
      ))}
    </div>
  )
}

export default App
