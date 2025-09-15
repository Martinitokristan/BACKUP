<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Profile List</title>
    
</head>
<body>
    <div class="container">
        <a href="/submitform" class="back-btn">← Back to Home</a>
        
        <h1 class="page-title" style="text-align: center;">Profile List</h1>

        
        <div id="profile-root"></div>
    </div>
    <script src="{{ mix('js/app.js') }}"></script>
</body>
</html>