document.getElementById('contact-form').addEventListener('submit', function(event) {
				event.preventDefault();    //don't refresh page.
				
				//Create variable to store user input,remove all space.
				var name = document.getElementById('form-name').value.trim();        
				var email = document.getElementById('form-email').value.trim();
				var message = document.getElementById('form-message').value.trim();
				
				// if check
				if (name === "" || email === "" || message === "") {
					alert("Please fill in all the information completely before submitting!");
				} else {
					alert("Thank you for your letter, " + name + "! Your message has been successfully delivered to the president of Umach Association of Debaters, and we will contact you via " + email + " as soon as possible :)");
					//reset user input.
					document.getElementById('contact-form').reset(); 
				}
			});