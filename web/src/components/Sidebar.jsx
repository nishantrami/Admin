import { NavLink } from 'react-router-dom';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Nav from 'react-bootstrap/Nav';

function Sidebar({ show, handleClose, currentUser, onLogout }) {
    return (
        <Offcanvas
            show={show}
            onHide={handleClose}
            responsive="lg"
            className="bg-dark text-white border-0"
            style={{ width: '260px', minWidth: '260px' }}
        >
            <Offcanvas.Header closeButton className="btn-close-white border-bottom border-secondary">
                <Offcanvas.Title className="fs-5 fw-bold">EduPerform</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body className="d-flex flex-column p-3 h-100">
                <div className="mb-4 text-center py-3 border-bottom border-secondary">
                    <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center text-white mb-2 fw-bold" style={{ width: '50px', height: '50px', fontSize: '1.25rem' }}>
                        {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : <i className="fa-solid fa-user-tie"></i>}
                    </div>
                    <h6 className="mb-0 fw-semibold text-truncate">{currentUser ? currentUser.name : 'Admin Portal'}</h6>
                    <small className="text-secondary text-xs text-truncate d-block">{currentUser ? currentUser.email : 'Result Management'}</small>
                </div>

                <Nav className="flex-column w-100 gap-1 flex-grow-1">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `nav-link text-white py-2.5 px-3 rounded hover-effect ${isActive ? 'bg-primary text-white' : ''}`
                        }
                        onClick={handleClose}
                    >
                        <i className="fa-solid fa-chart-pie me-2"></i> Overview
                    </NavLink>
                    <NavLink
                        to="/records"
                        className={({ isActive }) =>
                            `nav-link text-white py-2.5 px-3 rounded hover-effect ${isActive ? 'bg-primary text-white' : ''}`
                        }
                        onClick={handleClose}
                    >
                        <i className="fa-solid fa-graduation-cap me-2"></i> Student Records
                    </NavLink>
                    <NavLink
                        to="/add-result"
                        className={({ isActive }) =>
                            `nav-link text-white py-2.5 px-3 rounded hover-effect ${isActive ? 'bg-primary text-white' : ''}`
                        }
                        onClick={handleClose}
                    >
                        <i className="fa-solid fa-circle-plus me-2"></i> Add Result
                    </NavLink>
                </Nav>

                {currentUser && (
                    <div className="mt-auto pt-3 border-top border-secondary">
                        <button
                            className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2 py-2 fw-semibold"
                            onClick={() => {
                                handleClose();
                                onLogout();
                            }}
                        >
                            <i className="fa-solid fa-right-from-bracket"></i> Logout
                        </button>
                    </div>
                )}
            </Offcanvas.Body>
        </Offcanvas>
    );
}

export default Sidebar;
