Steps to Create a Drag-and-Drop Script

Select all draggable boxes — Use JavaScript to find all elements with the class .box and store them in a constant.
(This lets you control all draggable items together.)

Select the dropzone area — Find the element with the ID dropzone and store it in another constant.
(This is the area where boxes will be dropped.)

Loop through all boxes — Use a loop (like forEach) so you can attach drag events to every box.

Add a dragstart event — When a user starts dragging a box, trigger an event.
(This event will help you track which box is being dragged.)

Mark the box as being dragged — Inside the dragstart event, add a CSS class (like dragging) so the box looks visually active during the drag.

Store the box’s ID — Still inside dragstart, save the box’s unique ID into dataTransfer.
(You’ll use this ID later to identify which box was dropped.)

Add a dragend event — When the user finishes dragging, trigger another event.
(This will clean up the styles or effects added earlier.)

Remove the “dragging” effect — Inside the dragend event, remove the CSS class to return the box to its normal state.

Make the dropzone ready to accept drops — Add an event listener for the dragover event on the dropzone.
(This allows the drop action to happen.)

Prevent default behavior on dragover — By default, dropping is not allowed, so you must prevent the default browser action.

Add a visual highlight — While dragging over the dropzone, add a CSS class (like dragover) so students can see where the box will drop.

Remove highlight on dragleave — When the dragged box leaves the dropzone area, remove the highlight class.

Handle the actual drop — Add a drop event listener to the dropzone to control what happens when the box is released.

Prevent default behavior on drop — Again, stop the default browser action to fully control the drop.

Retrieve the dragged box’s ID — Get the stored box ID from the dataTransfer object.

Find the dragged box — Use the ID to locate the actual box element in the document.

Place the box inside the dropzone — Append the box element to the dropzone area so it visibly moves there.

Remove any drop highlight — Finally, remove the dragover class to reset the visual effect after the box has been dropped.