import Button from 'react-bootstrap/Button';

function Header({ handleShow, currentUser, onLogout }) {
    return (
        <header className="navbar navbar-light bg-white border-bottom px-4 py-3 d-flex justify-content-between align-items-center shadow-sm">
            <div className="d-flex align-items-center gap-2">
                <Button variant="outline-dark" className="d-lg-none me-2" onClick={handleShow}>
                    <i className="fa-solid fa-bars"></i>
                </Button>
                <span className="navbar-brand mb-0 h5 fw-bold text-primary">
                    Dashboard
                </span>
            </div>
            <div className="d-flex align-items-center gap-3">
                <span className="badge bg-success-subtle text-success border border-success px-2.5 py-1.5 text-xs d-none d-sm-inline-block">
                    System Active
                </span>
                {currentUser && (
                    <div className="d-flex align-items-center gap-3 border-start ps-3">
                        <div className="text-end d-none d-md-block">
                            <div className="fw-semibold text-sm text-slate-800">{currentUser.name}</div>
                            <div className="text-xs text-muted">{currentUser.email}</div>
                        </div>
                        <div className="bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: '40px', height: '40px' }}>
                            {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'A'}
                        </div>
                        <Button 
                            variant="outline-danger" 
                            size="sm" 
                            className="d-flex align-items-center gap-1.5 px-2.5 py-1.5 text-xs fw-semibold"
                            onClick={onLogout}
                            title="Log Out"
                        >
                            <i className="fa-solid fa-right-from-bracket"></i>
                            <span className="d-none d-sm-inline">Logout</span>
                        </Button>
                    </div>
                )}
            </div>
        </header>
    );
}

export default Header;