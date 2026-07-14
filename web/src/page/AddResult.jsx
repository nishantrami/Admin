import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { toast } from 'react-toastify';

function AddResult({ addResult }) {
    const [name, setName] = useState('');
    const [rollNumber, setRollNumber] = useState('');
    const [subject, setSubject] = useState('Mathematics');
    const [marks, setMarks] = useState('');
    const [maxMarks, setMaxMarks] = useState('100');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name.trim() || !rollNumber.trim() || marks === '') {
            toast.error('Please fill in all fields.');
            return;
        }

        const numericMarks = Number(marks);
        const numericMax = Number(maxMarks);

        if (isNaN(numericMarks) || isNaN(numericMax) || numericMarks < 0 || numericMax <= 0) {
            toast.error('Marks must be positive numbers.');
            return;
        }

        if (numericMarks > numericMax) {
            toast.error(`Marks obtained cannot exceed maximum marks (${numericMax}).`);
            return;
        }

        addResult({
            name: name.trim(),
            rollNumber: rollNumber.trim().toUpperCase(),
            subject,
            marksObtained: numericMarks,
            maxMarks: numericMax,
        });

        toast.success(`Successfully added record for ${name}!`);

        // Reset fields
        setName('');
        setRollNumber('');
        setMarks('');
    };

    return (
        <div className="card border-0 shadow-sm p-4 rounded-3 mx-auto animate-fade-in" style={{ maxWidth: '600px' }}>
            <h5 className="fw-bold mb-4 border-bottom pb-2">Enter Score Details</h5>

            <Form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                <Form.Group controlId="studentName">
                    <Form.Label className="text-muted text-xs fw-semibold">Student Full Name</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="e.g. Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="text-sm"
                    />
                </Form.Group>

                <Form.Group controlId="studentRoll">
                    <Form.Label className="text-muted text-xs fw-semibold">Student Roll Number</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="e.g. Roll Number"
                        value={rollNumber}
                        onChange={(e) => setRollNumber(e.target.value)}
                        className="text-sm"
                    />
                </Form.Group>

                <div className="row g-3">
                    <div className="col-12 col-sm-6">
                        <Form.Group controlId="studentSubject">
                            <Form.Label className="text-muted text-xs fw-semibold">Subject Title</Form.Label>
                            <Form.Select
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                className="text-sm"
                            >
                                <option value="Mathematics">Mathematics</option>
                                <option value="Science">Science</option>
                                <option value="English">English</option>
                                <option value="Computer Science">Computer Science</option>
                                <option value="History">History</option>
                            </Form.Select>
                        </Form.Group>
                    </div>
                    <div className="col-6 col-sm-3">
                        <Form.Group controlId="studentMarks">
                            <Form.Label className="text-muted text-xs fw-semibold">Score Obtained</Form.Label>
                            <Form.Control
                                type="number"
                                placeholder="Score"
                                value={marks}
                                onChange={(e) => setMarks(e.target.value)}
                                className="text-sm"
                            />
                        </Form.Group>
                    </div>
                    <div className="col-6 col-sm-3">
                        <Form.Group controlId="studentMaxMarks">
                            <Form.Label className="text-muted text-xs fw-semibold">Out Of (Max)</Form.Label>
                            <Form.Control
                                type="number"
                                placeholder="Max Marks"
                                value={maxMarks}
                                onChange={(e) => setMaxMarks(e.target.value)}
                                className="text-sm"
                            />
                        </Form.Group>
                    </div>
                </div>

                <Button type="submit" variant="primary" className="w-100 py-2.5 mt-3 text-xs fw-semibold shadow-sm">
                    Submit Result Sheet
                </Button>
            </Form>
        </div>
    );
}

export default AddResult;
