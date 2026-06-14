type Props = {
  method: () => void;
};

export default function CreateNote({ method }: Props) {
  return (
    <div className="">
      {/* Right Pane */}
      <main className="flex-1 overflow-y-auto">
        <button onClick={method}>✖</button>
        <form className="w-full">
          <input
            placeholder="Title..."
            className="py-2 px-10 focus:outline-0"
          ></input>
          <textarea
            placeholder="Content"
            className="w-full py-2 px-10 rounded-lg focus:outline-0"
            rows={50}
          ></textarea>
        </form>
      </main>
    </div>
  );
}
