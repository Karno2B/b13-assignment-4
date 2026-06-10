Answer to Question No.1 :
These DOM methods are used to HTML Element but they are work.
getElementById() is used to select a specific HTML element by its ID. On the other hand, getElementsByClassName() is used to select multiple HTML elements that share the same class name.
Again querySelector() is used to select  any CSS selector first matching element.On the other hand querySelectorAll() is used to select any CSS selector NodeList (all matching elements).

Answer to Question No.2: 
To create and insert a new element into the DOM, first we create the element using document.createElement(). Then we can add content, attributes, or classes to it, and finally insert it into the DOM using methods like appendChild(), append().

Answer to Question No.3:
Event Bubbling is a DOM event propagation mechanism where an event starts from the target element and then bubbles up through its parent elements until it reaches the document root.

How it works:

When an event occurs on an element, it first runs on that element and then propagates upward to its parent, grandparent, and so on.
Answer to Question No.4:
Event Delegation is a technique where we attach a single event listener to a parent element instead of adding event listeners to multiple child elements. It works because of Event Bubbling.
Improves performance by reducing the number of event listeners.
Makes code cleaner and easier to maintain.
Works for dynamically added elements without adding new event listeners.
Answer to Question No.5:
preventDefault() stops the browser's default action, while stopPropagation() stops the event from propagating to parent elements in the DOM