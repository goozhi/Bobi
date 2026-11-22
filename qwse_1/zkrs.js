
        if (new Date().getHours() > 18 || new Date().getHours() < 8) {
            changeTheme("dark")
        }
        function changeFontSize(vn_kp = 100) {
            document.documentElement.style.setProperty('--font-size', String(vn_kp).replace(/^(\d+)$/, "$1%"));
        }
        function changeMaxWidth(vn_kp = 100) {
            document.documentElement.style.setProperty('--max-width', String(vn_kp).replace(/^(\d+)$/, "$1%"));
        }
        function changeTheme(rj_theme = 'dark') {

            if (rj_theme === "dark") {

                document.documentElement.style.setProperty('--bg-color', '#333');
                
                document.documentElement.style.setProperty('--bg-1', '#cccccc44');

                document.documentElement.style.setProperty('--text-color', '#eee');

            } else if (rj_theme === 'little-dark') {
                document.documentElement.style.setProperty('--bg-color', '#aaaaaa');

                document.documentElement.style.setProperty('--text-color', '#eee');

            } else {

                document.documentElement.style.setProperty('--bg-color', '#f0f0f2');
                // document['code-editor'].style.setProperty('background-color', "#f0f0f2")
                document.documentElement.style.setProperty('--text-color', '#000');

            }

        }