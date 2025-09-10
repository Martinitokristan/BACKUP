<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>Laravel + React</title>
</head>
<body>
    <h2 style= "text-align:center; margin-top: 50px;">
        <strong>Kristan C. Martinito</strong>
    </h2>
    <p style= "text-align:center; font-size: 20px;">
        <strong>guys help!!</strong>
    </p>
   

    
    <div id="app"></div>
    <script src="{{ mix('js/app.js') }}"></script>

    <script>
        // Debug script to check if the DOM is loaded
        document.addEventListener('DOMContentLoaded', function() {
            console.log('DOM fully loaded and parsed');
            console.log('CSRF Token:', document.querySelector('meta[name="csrf-token"]')?.content);
        });
    </script>
</body>
</html>
