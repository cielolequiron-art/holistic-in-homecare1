const fs = require('fs');
let rules = fs.readFileSync('firestore.rules', 'utf8');

// Update isValidDocument
rules = rules.replace(
  "(!('url' in data) || (data.url is string && data.url.size() <= 1000)) &&",
  "(!('url' in data) || (data.url is string && data.url.size() <= 1000)) &&\n             (!('sharedWithStaff' in data) || data.sharedWithStaff is bool) &&"
);

// Update documents rules
rules = rules.replace(
  "allow get: if isSignedIn() && isValidId(documentId) && (isAdmin() || isStaff());\n      allow list: if isSignedIn() && (isAdmin() || isStaff());",
  "allow get: if isSignedIn() && isValidId(documentId) && (isAdmin() || (isStaff() && resource.data.sharedWithStaff == true));\n      allow list: if isSignedIn() && (isAdmin() || (isStaff() && resource.data.sharedWithStaff == true));"
);

// Update document update rule
rules = rules.replace(
  "(incoming().diff(existing()).affectedKeys().hasOnly(['title', 'content', 'url', 'updatedAt']));",
  "(incoming().diff(existing()).affectedKeys().hasOnly(['title', 'content', 'url', 'sharedWithStaff', 'updatedAt']));"
);

fs.writeFileSync('firestore.rules', rules);
