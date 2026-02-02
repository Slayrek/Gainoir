function toggleFAQ(element) {
    const answer = element.querySelector('.faq-answer');
    const isOpen = element.classList.contains('pos');

    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== element) {
            item.classList.replace('pos', 'neg');
            const otherAnswer = item.querySelector('.faq-answer');
            otherAnswer.style.maxHeight = null;
            otherAnswer.style.opacity = "0";
            // item.style.overflow = "visible"; // Повертаємо видимість мітки
        }
    });

    if (!isOpen) {
        element.classList.replace('neg', 'pos');
        answer.style.opacity = "1";
        answer.style.maxHeight = answer.scrollHeight + 40 + "px";
    } else {
        element.classList.replace('pos', 'neg');
        answer.style.maxHeight = null;
        answer.style.opacity = "0";
    }
}