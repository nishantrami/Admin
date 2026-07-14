
import Table from 'react-bootstrap/Table';
import { Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale,
    LinearScale,
    BarElement,
    Title,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
);

function Overview({ results, passMark }) {

    // Calculations
    const uniqueStudents = [...new Set(results.map(r => r.rollNumber))];
    const totalStudents = uniqueStudents.length;
    const totalPapers = results.length;

    const averageScore = totalPapers > 0
        ? (results.reduce((acc, curr) => acc + (curr.marksObtained / curr.maxMarks) * 100, 0) / totalPapers).toFixed(1)
        : 0;

    const passedResults = results.filter(r => (r.marksObtained / r.maxMarks) * 100 >= passMark);
    const passRate = totalPapers > 0 ? ((passedResults.length / totalPapers) * 100).toFixed(1) : 0;
    const failedCount = totalPapers - passedResults.length;

    return (
        <div className="animate-fade-in">
            {/* KPI Metrics */}
            <div className="row g-3 mb-4">
                <div className="col-12 col-md-4">
                    <div className="card border-0 shadow-sm p-4 h-100 rounded-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 className="text-muted text-xs uppercase mb-1">Total Students</h6>
                                <h2 className="mb-0 fw-bold">{totalStudents}</h2>
                            </div>
                            <div className="bg-primary-subtle text-primary p-3 rounded-3">
                                <i className="fa-solid fa-users fa-xl"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-4">
                    <div className="card border-0 shadow-sm p-4 h-100 rounded-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 className="text-muted text-xs uppercase mb-1">Average Percentage</h6>
                                <h2 className="mb-0 fw-bold">{averageScore}%</h2>
                            </div>
                            <div className="bg-success-subtle text-success p-3 rounded-3">
                                <i className="fa-solid fa-square-poll-vertical fa-xl"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-4">
                    <div className="card border-0 shadow-sm p-4 h-100 rounded-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 className="text-muted text-xs uppercase mb-1">Overall Pass Rate</h6>
                                <h2 className="mb-0 fw-bold">{passRate}%</h2>
                            </div>
                            <div className="bg-warning-subtle text-warning p-3 rounded-3">
                                <i className="fa-solid fa-circle-check fa-xl"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Entries & Chart */}
            <div className="row g-4">
                <div className="col-12 col-xl-8">
                    <div className="card border-0 shadow-sm p-4 rounded-3 h-100">
                        <h5 className="fw-bold mb-3"><i className="fa-solid fa-list-ol me-2 text-primary"></i>Recent Entries</h5>
                        <div className="table-responsive">
                            <Table hover className="align-middle mb-0">
                                <thead className="table-light text-xs uppercase">
                                    <tr>
                                        <th>Student</th>
                                        <th>Roll No</th>
                                        <th>Subject</th>
                                        <th>Score</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {results.slice(0, 5).map(r => {
                                        const pct = ((r.marksObtained / r.maxMarks) * 100).toFixed(0);
                                        const passed = pct >= passMark;
                                        return (
                                            <tr key={r.id}>
                                                <td className="fw-semibold">{r.name}</td>
                                                <td>{r.rollNumber}</td>
                                                <td>{r.subject}</td>
                                                <td>{r.marksObtained}/{r.maxMarks} <small className="text-muted">({pct}%)</small></td>
                                                <td>
                                                    <span className={`badge text-xxs ${passed ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                                                        {passed ? 'Passed' : 'Failed'}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                    {results.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="text-center py-4 text-muted">No student records found. Add some in the Add Result tab!</td>
                                        </tr>
                                    )}
                                </tbody>
                            </Table>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-xl-4">
                    <div className="card border-0 shadow-sm p-4 rounded-3 h-100 d-flex flex-column justify-content-between">
                        <div>
                            <h5 className="fw-bold mb-3"><i className="fa-solid fa-circle-info me-2 text-primary"></i>System Information</h5>
                            <div className="d-flex flex-column gap-2 mb-3">
                                <div className="p-2 bg-light rounded-3 text-xs d-flex justify-content-between">
                                    <span>Passing Score:</span> <strong>{passMark}%</strong>
                                </div>
                                <div className="p-2 bg-light rounded-3 text-xs d-flex justify-content-between">
                                    <span>Total Papers:</span> <strong>{totalPapers} sheets</strong>
                                </div>
                            </div>
                        </div>

                        {totalPapers > 0 ? (
                            <div className="mt-2" style={{ maxHeight: '180px', display: 'flex', justifyContent: 'center' }}>
                                <Pie
                                    data={{
                                        labels: ['Passed', 'Failed'],
                                        datasets: [{
                                            data: [passedResults.length, failedCount],
                                            backgroundColor: ['rgba(40, 167, 69, 0.75)', 'rgba(220, 53, 69, 0.75)'],
                                            borderColor: ['#28a745', '#dc3545'],
                                            borderWidth: 1
                                        }]
                                    }}
                                    options={{
                                        responsive: true,
                                        maintainAspectRatio: false,
                                        plugins: {
                                            legend: {
                                                position: 'left',
                                                labels: { boxWidth: 15, font: { size: 15 } }
                                            }
                                        }
                                    }}
                                />
                            </div>
                        ) : (
                            <p className="text-muted text-xs text-center">No chart data available.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Overview;
