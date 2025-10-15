import React from "react";

const BookInfo = () => {
    const book = {
        name: "Перевтілення",
        author: "Франц Кафка",
        genre: 'Новела',
        pages: 160,
        reviews: [
            {
                id: 1,
                user: "Ivan",
                comment: "Цікава книга, рекомендую до прочитання."
            },
            {
                id: 2,
                user: "Olena",
                comment: "Глибокий зміст, змушує задуматися."
            },
            {
                id: 3,
                user: "Petro",
                comment: "Неймовірна книга, не зміг відірватися!"
            },
        ],
    };

    return (
        <div >
            <h1>{book.name}</h1>
            <p>Автор: {book.author}</p>
            <p>Жанр: {book.genre}</p>
            <p>Кількість сторінок: {book.pages}</p>

            <h2>Відгуки:</h2>
            {book.reviews.map((review) => (
                <div key={review.id} style={{ textAlign: "center" }}>
                    <p>{review.user}: {review.comment}</p>
                </div>
            ))}
        </div>
    );
};

export default BookInfo;
