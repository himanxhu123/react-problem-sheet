import useToggle from "../hooks/useToggle";
function ToggleDemo() {
    const [show, toggleShow] = useToggle();
    return (
        <div>
            <button onClick={toggleShow}>Toggle</button>
            {show && <p>This text is visible</p>}
        </div>
    );
}
export default ToggleDemo;
