function Form({ name, setName }) {
  function handleChange(ev) {
    setName(ev.target.value);
  }

  function handleSubmit(ev) {
    ev.preventDefault();
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="form__label" htmlFor="name">Nombre</label>
      <input
        id="name"
        type="text"
        value={name}
        onChange={handleChange}
        placeholder="Escribe tu nombre"
        className="form__input"
        autoComplete="off"
      />
      <p className="form__help">Aparecerá en los mensajes del juego.</p>
    </form>
  );
}

export default Form;
