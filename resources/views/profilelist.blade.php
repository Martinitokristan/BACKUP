<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Profile List</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <div class="container">
        <a href="/submitform" class="btn btn-primary mb-4">← Back to Home</a>
        <h1 class="text">Profile List</h1>
        <div id="profile-root"></div>
    </div>
    <script src="{{ mix('js/app.js') }}"></script>
</body>
</html>