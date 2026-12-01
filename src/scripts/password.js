// Botón del ojo: muestra u oculta la contraseña

//Buscar los botones
document.querySelectorAll('[data-password-toggle]').forEach((button) => {
  
  //Busca el elemento con id password
  const input = document.getElementById(button.dataset.passwordToggle)

  //busca el icono dentro del boton
  const icon = button.querySelector('use')

  //Detectar el click
  button.addEventListener('click', () => {
    const show = input.type === 'password'

    //Cambiar entre tipo de campo (texto o password)
    const base = import.meta.env.BASE_URL
    input.type = show ? 'text' : 'password'

    //Cambiar el icono
    button.setAttribute('aria-pressed', String(show))
    button.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña')
    icon.setAttribute('href', show ? `${base}icons.svg#icon-eye` : `${base}icons.svg#icon-eye-off`)  })
})
