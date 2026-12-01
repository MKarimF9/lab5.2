1. it prevents default browser functionality allowing users to interact with the forms and not reset the inputs and implement custom logics


2. HTML4 Validation is fast and easy to implement from already defined attributes while JS based validation can be customized to specification. JS validation also runs live. 
3. It is device local and not secure. 

4. I had to make sure it validates all the missing value, pattern match and length. I would check for one and not the other. 

5. i used eventlistener with input to trigger when the user interacts with the form and matched appropriate message with the input description.