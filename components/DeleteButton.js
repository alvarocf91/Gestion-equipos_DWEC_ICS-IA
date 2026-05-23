"use client";

export default function DeleteButton({ texto = "Borrar" }) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        const confirmar = window.confirm(
          "¿Seguro que quieres borrar este registro? Esta acción no se puede deshacer."
        );

        if (!confirmar) {
          e.preventDefault();
        }
      }}
    >
      {texto}
    </button>
  );
}