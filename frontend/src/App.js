import React, { useState, useEffect } from 'react';
import api from './services/api';
import PatientForm from './components/PatientForm';
import PatientList from './components/PatientList';
import Dashboard from './components/Dashboard';
import { ArrowLeft } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [patients, setPatients] = useState([]);
  const [editingPatient, setEditingPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (currentView === 'patients') {
      fetchPatients();
    }
  }, [currentView]);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const data = await api.getAllPatients();
      setPatients(data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch patients:', err);
      setError('Could not connect to backend. Make sure the server is running on port 3000.');
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (patientData) => {
    try {
      if (editingPatient) {
        await api.updatePatient(editingPatient.id, patientData);
        setEditingPatient(null);
      } else {
        await api.createPatient(patientData);
      }
      fetchPatients();
    } catch (err) {
      alert('Error saving patient: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this patient record?')) {
      try {
        await api.deletePatient(id);
        fetchPatients();
      } catch (err) {
        alert('Error deleting patient: ' + (err.response?.data?.error || err.message));
      }
    }
  };

  const renderPatientManagement = () => (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between border-b pb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
              Patient Management
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage your clinic's patient records and history
            </p>
          </div>
          <button
            onClick={() => setCurrentView('dashboard')}
            className="mt-4 md:mt-0 flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
          >
            <ArrowLeft className="mr-2" size={20} />
            Back to Dashboard
          </button>
        </header>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-8 rounded shadow-sm" role="alert">
            <p className="font-bold">Connection Error</p>
            <p>{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-10">
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
            <div className="p-6 border-b border-gray-50 bg-gray-50/50">
              <h2 className="text-xl font-semibold text-gray-800">
                {editingPatient ? 'Edit Patient Record' : 'Register New Patient'}
              </h2>
            </div>
            <div className="p-6">
              <PatientForm
                onSubmit={handleCreateOrUpdate}
                initialData={editingPatient}
                onCancel={editingPatient ? () => setEditingPatient(null) : null}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
            <div className="p-6 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Patient List</h2>
              {loading && <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>}
            </div>
            {loading && patients.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500">Loading patient records...</p>
              </div>
            ) : (
              <div className="p-0">
                <PatientList
                  patients={patients}
                  onEdit={setEditingPatient}
                  onDelete={handleDelete}
                />
              </div>
            )}
          </div>
        </div>

        <footer className="mt-16 text-center text-gray-400 text-xs">
          &copy; {new Date().getFullYear()} MediCare Tech HMS - Rwandan Clinic Network
        </footer>
      </div>
    </div>
  );

  return (
    <div className="font-sans">
      {currentView === 'dashboard' ? (
        <Dashboard onNavigate={(view) => setCurrentView(view)} />
      ) : currentView === 'patients' ? (
        renderPatientManagement()
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white p-6">
          <h1 className="text-4xl font-bold mb-4">Module Under Construction</h1>
          <p className="text-slate-400 mb-8 text-xl">The {currentView} management module is coming soon.</p>
          <button
            onClick={() => setCurrentView('dashboard')}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors font-medium flex items-center"
          >
            <ArrowLeft className="mr-2" size={20} />
            Back to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
