<html>
    <head></head>
    <body>
        <p id="demo">Hello</p>
        <button onclick="changeText()">Click me</button>

        <script>
            function changeText(){
                var demo = document.getElementById("demo");
                demo.textContent = "Demo Changed!";
                demo.style.color = "green";

            }
        </script>
    </body>
</html>
