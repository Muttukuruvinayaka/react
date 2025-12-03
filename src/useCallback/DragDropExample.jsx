import React,{useState,useCallback} from 'react'

const DragDropExample = () => {
  const [list1, setList1] = useState(["🍎 Apple", "🍌 Banana", "🍇 Grapes"]);
  const [list2, setList2] = useState(["🥕 Carrot", "🥦 Broccoli"]);
    // ✅ Track dragged item
  const [draggedItem, setDraggedItem] = useState(null);

   // ✅ Handlers with useCallback
  const handleDragStart = useCallback((item) => {
    setDraggedItem(item);
  }, []);

   const handleDrop = useCallback(
    (targetList) => {
      if (!draggedItem) return;

      if (targetList === "list1") {
        setList1((prev) => [...prev, draggedItem]);
        setList2((prev) => prev.filter((i) => i !== draggedItem));
      } else {
        setList2((prev) => [...prev, draggedItem]);
        setList1((prev) => prev.filter((i) => i !== draggedItem));
      }

      setDraggedItem(null); // reset
    },
    [draggedItem]
  );
  return (
    <>
    <div>
        {/* List 1 */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={() => handleDrop("list1")}
        style={{
          flex: 1,
          minHeight: "200px",
          border: "2px dashed #007bff",
          padding: "12px",
        }}
      >
        <h3>List 1</h3>
        {list1.map((item) => (
          <div
            key={item}
            draggable
            onDragStart={() => handleDragStart(item)}
            style={{
              padding: "8px",
              margin: "6px 0",
              background: "#f0f0f0",
              cursor: "grab",
            }}
          >
            {item}
          </div>
        ))}
      </div>

      {/* List 2 */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={() => handleDrop("list2")}
        style={{
          flex: 1,
          minHeight: "200px",
          border: "2px dashed #28a745",
          padding: "12px",
        }}
      >
        <h3>List 2</h3>
        {list2.map((item) => (
          <div
            key={item}
            draggable
            onDragStart={() => handleDragStart(item)}
            style={{
              padding: "8px",
              margin: "6px 0",
              background: "#f0f0f0",
              cursor: "grab",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default DragDropExample
