import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Overview from './page/Overview';
import StudentRecord from './page/StudentRecord';
import AddResult from './page/AddResult';
import Login from './page/Login';
import Register from './page/Register';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const initialData = [
    { id: 1, name: 'Kirtan', rollNumber: 'A101', subject: 'Mathematics', marksObtained: 67, maxMarks: 100 },
    { id: 2, name: 'Nishant', rollNumber: 'A102', subject: 'Mathematics', marksObtained: 70, maxMarks: 100 },
    { id: 3, name: 'OM', rollNumber: 'A103', subject: 'Mathematics', marksObtained: 40, maxMarks: 100 },
    { id: 4, name: 'Demo', rollNumber: 'A104', subject: 'Science', marksObtained: 32, maxMarks: 100 },
    { id: 5, name: 'Demo2', rollNumber: 'A105', subject: 'Science', marksObtained: 32, maxMarks: 100 },
];

function App() {
    const [currentUser, setCurrentUser] = useState(() => {
        const saved = localStorage.getItem('currentUser');
        return saved ? JSON.parse(saved) : null;
    });

    const [results, setResults] = useState(initialData);
    const [showSidebar, setShowSidebar] = useState(false);
    const passMark = 40;

    const handleCloseSidebar = () => setShowSidebar(false);
    const handleShowSidebar = () => setShowSidebar(true);

    const addResult = (newRecord) => {
        const recordWithId = {
            ...newRecord,
            id: Date.now()
        };
        setResults(prev => [recordWithId, ...prev]);
    };

    const deleteResult = (id) => {
        setResults(prev => prev.filter(r => r.id !== id));
    };

    const loginUser = (user) => {
        setCurrentUser(user);
    };

    const logoutUser = () => {
        localStorage.removeItem('currentUser');
        setCurrentUser(null);
    };


    if (!currentUser) {
        return (
            <>
                <Routes>
                    <Route path="/login" element={<Login onLogin={loginUser} />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
                <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
            </>
        );
    }


    return (
        <div className="d-flex min-vh-100 bg-light">

            <Sidebar
                show={showSidebar}
                handleClose={handleCloseSidebar}
                currentUser={currentUser}
                onLogout={logoutUser}
            />


            <div className="flex-grow-1 d-flex flex-column min-vh-100">

                <Header
                    handleShow={handleShowSidebar}
                    currentUser={currentUser}
                    onLogout={logoutUser}
                />

                <main className="p-4 flex-grow-1">
                    <Routes>
                        <Route path="/" element={<Overview results={results} passMark={passMark} />} />
                        <Route path="/records" element={<StudentRecord results={results} deleteResult={deleteResult} passMark={passMark} />} />
                        <Route path="/add-result" element={<AddResult addResult={addResult} />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
            </div>
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
        </div>
    );
}

export default App;