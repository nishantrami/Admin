import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';

function StudentRecord({ results, deleteResult, passMark }) {

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this result?')) {
            deleteResult(id);
        }
    };

    const filteredResults = results.filter(r =>
        r.name.toLowerCase()||
        r.rollNumber.toLowerCase() ||
        r.subject.toLowerCase()
    );

    return (
        <div className="card border-0 shadow-sm p-4 rounded-3 animate-fade-in">
            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-stretch align-items-sm-center mb-3 gap-2">
                <h5 className="fw-bold mb-0">Grade Database</h5>
            </div>

            <div className="table-responsive">
                <Table hover className="align-middle">
                    <thead className="table-light text-xs uppercase">
                        <tr>
                            <th>Student</th>
                            <th>Roll Number</th>
                            <th>Subject</th>
                            <th>Marks Obtained</th>
                            <th>Max Marks</th>
                            <th>Percentage</th>
                            <th>Status</th>
                            <th className="text-end">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredResults.map(r => {
                            const pct = ((r.marksObtained / r.maxMarks) * 100).toFixed(0);
                            const passed = pct >= passMark;
                            return (
                                <tr key={r.id}>
                                    <td className="fw-semibold">{r.name}</td>
                                    <td>{r.rollNumber}</td>
                                    <td>{r.subject}</td>
                                    <td>{r.marksObtained}</td>
                                    <td>{r.maxMarks}</td>
                                    <td className="fw-bold text-primary">{pct}%</td>
                                    <td>
                                        <span className={`badge text-xxs ${passed ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                                            {passed ? 'Passed' : 'Failed'}
                                        </span>
                                    </td>
                                    <td className="text-end">
                                        <Button
                                            variant="link"
                                            className="text-danger p-0"
                                            onClick={() => handleDelete(r.id)}
                                        >
                                            <i className="fa-solid fa-trash-can"></i>
                                        </Button>
                                    </td>
                                </tr>
                            );
                        })}
                        {filteredResults.length === 0 && (
                            <tr>
                                <td colSpan="8" className="text-center py-4 text-muted">No student records match search criteria.</td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            </div>
        </div>
    );
}

export default StudentRecord;
