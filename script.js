document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('editor');

    const buttons = document.querySelectorAll('.toolbar-button');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const command = button.dataset.command;
            if (command) {
                document.execCommand(command, false, null);
                editor.focus();
            }
        });
    });

    const selects = document.querySelectorAll('.toolbar-select');
    selects.forEach(select => {
        select.addEventListener('change', () => {
            const command = select.dataset.command;
            const value = select.value;
            if (command && value) {
                document.execCommand(command, false, value);
                editor.focus();
            }
        });
    });

    const inputs = document.querySelectorAll('.toolbar-input');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            const command = input.dataset.command;
            const value = input.value;
            if (command && value) {
                document.execCommand(command, false, value);
                editor.focus();
            }
        });
    });
});
