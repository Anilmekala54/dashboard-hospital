import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import PatientProfile from "./components/PatientProfile";
import DiagnosisHistory from "./components/DiagnosisHistory";
import RightProfile from "./components/RightProfile"; // 🧩 You'll create this next
import { getPatientData } from "./services/api";

function App() {
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const jessica = await getPatientData();
      setPatient(jessica);
    }
    fetchData();
  }, []);

  if (!patient) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600 text-lg">
        Loading patient data...
      </div>
    );
  }

  return (
    <div className="p-5 bg-gray-50 min-h-screen">
      <Header />

      {/* Main grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[22%_52%_22%] gap-6 mt-6 justify-center">

        {/* Left column: Patient list */}
        <PatientProfile patient={patient} />

        {/* Middle column: Diagnosis History */}
       <div>
         <DiagnosisHistory diagnosisHistory={patient.diagnosis_history} 
          diagnosticList={patient?.diagnostic_list} />
          
        </div>

        
        <RightProfile patient={patient}
          LabResults results={patient.lab_results}  />
      </div>
    
    </div>
  );
}

export default App;
