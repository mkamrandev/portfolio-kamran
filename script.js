function scrolltop() {
    let a = window.document;
    a = location.href = '#home';
}
let contact = document.getElementById('contactForm');
// contact.addEventListener('submit', function (e) {
//     e.preventDefault();
//     alert(`Sorry Request cannot be accepted due to some technical errors`);
// })


document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting

    // Get form values
    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var phone = document.getElementById('phone').value;
    var message = document.getElementById('message').value;

    // Construct email link
    var subject = 'New Contact Form Submission';
    var emailBody = 'Name: ' + name + '%0D%0AEmail: ' + email + '%0D%0APhone: ' + phone + '%0D%0AMessage: ' + message;
    var emailLink = 'mailto:contactwithmr.kamran@gmail.com' + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(emailBody);

    // Open default email client with email link
    window.location.href = emailLink;
});