Keeping routes, models, and the database connection in separate folders makes the project cleaner and easier to manage. It’s simpler to understand and update, especially when working with others.

PUT vs PATCH: PUT replaces the whole item, but my /:id endpoint only changes the fields I send, so it’s more like PATCH.

DELETE response: I just send a short success message to confirm it worked. Returning the deleted item isn’t really needed and could show sensitive info.
