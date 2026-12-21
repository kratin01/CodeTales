import { useEffect, useRef } from "react";

export default function DeleteConfirmationModal({ onClose, onConfirm, title, subject }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} onCancel={onClose} aria-labelledby="confirm-title"
      className="m-auto w-[90%] max-w-md rounded-2xl p-6 backdrop:bg-black/40">
      <h2 id="confirm-title" className="text-xl font-semibold">Delete {subject}?</h2>
      <p className="my-5 wrap-anywhere">“{title}” will be permanently deleted.</p>
      <div className="flex justify-end gap-5">
        <button className="action" onClick={onClose}>Cancel</button>
        <button className="bg-red-700 text-white rounded-full px-5" onClick={onConfirm}>Delete</button>
      </div>
    </dialog>
  );
}
