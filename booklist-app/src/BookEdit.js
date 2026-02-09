import React, { useState, useEffect } from 'react';
import { Button, Container, Form, FormGroup, Label, Input } from 'reactstrap';
import { Link, useParams, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function BookEdit() {
    const emptyBook = {
        title: '',
        author: ''
    };

    const [book, setBook] = useState(emptyBook);
    const [isLoading, setIsLoading] = useState(true);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBook = async () => {
            if (id !== 'new') {
                const response = await fetch(`/api/book/${id}`);
                const data = await response.json();
                setBook(data);
            }
            setIsLoading(false);
        };
        fetchBook();
    }, [id]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setBook(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsLoading(true);

        await fetch('/api/book', {
            method: book._id ? 'PUT' : 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(book),
        });
        setIsLoading(false);
        navigate('/');
    };

    const title = <h2 className="mt-3">
        {book._id ? 'Edit Book' : 'Add Book'}</h2>;

    return (
        <div>
            <Container fluid>
                {title}
                <Form onSubmit={handleSubmit}>
                    <FormGroup>
                        <Label for="title">Title</Label>
                        <Input type="text" name="title" id="title" value={book.title || ''} onChange={handleChange} autoComplete="title" />
                    </FormGroup>
                    <FormGroup>
                        <Label for="author">Author</Label>
                        <Input type="text" name="author" id="author" value={book.author || ''} onChange={handleChange} autoComplete="author" />
                    </FormGroup>
                    <Button color="success" type="submit" disabled={isLoading}>
                        {isLoading ? 'Saving...' : 'Save'}
                    </Button>{' '}
                    <Button color="secondary" tag={Link} to="/">Cancel</Button>
                </Form>
            </Container>
        </div>
    );
}

export default BookEdit;