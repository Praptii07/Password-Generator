//Learn useCallback,useEffect and useRef

import { useState, useEffect, useCallback ,useRef} from "react";

const GeneratePassword = () => {
    const [length, setLength] = useState(8);
    const [numberAllowed, setNumberAllowed] = useState(false);
    const [charAllowed, setCharAllowed] = useState(false);
    const [password, setPassword] = useState("");
    const passwordRef = useRef(null);
    // Generate Password
    const PasswordGenerator = useCallback(() => {
        let pass = "";
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
        if (numberAllowed) str += "0123456789";
        if (charAllowed) str += "!@#$%^&*(){}[]";

        for (let i = 0; i < length; i++) {
            const index = Math.floor(Math.random() * str.length);
            pass += str.charAt(index);
        }

        setPassword(pass);
    }, [length, numberAllowed, charAllowed]);

    useEffect(() => {
        PasswordGenerator();
    }, [PasswordGenerator]);

    const copyToClipboard = () => {
        passwordRef.current?.select();
        passwordRef.current?.setSelectionRange(0,32);
        navigator.clipboard.writeText(password);

    };
    return (
        <div className="container mt-5">
            <div className="card p-4 shadow-lg">
                <h2 className="mb-4 text-center">🔐 Password Generator</h2>

                {/* Password Display + Copy Button */}
                <div className="input-group mb-4 ">
                    <input
                        type="text"
                        className="form-control alert alert-success text-center fw-bold"
                        value={password}
                        readOnly
                        ref={passwordRef}
                    />
                    <button
                        className="btn bg-success  alert alert-success text-center fw-bold"
                        type="button"
                        onClick={copyToClipboard}
                        title="Copy to clipboard"
                    >
                        📋
                    </button>
                </div>

                {/* Slider for Length */}
                <label htmlFor="lengthRange" className="form-label">
                    Password Length: <strong>{length}</strong>
                </label>
                <input
                    type="range"
                    className="form-range mb-3"
                    id="lengthRange"
                    min="4"
                    max="32"
                    value={length}
                    onChange={(e) => setLength(Number(e.target.value))}
                />

                {/* Checkboxes */}
                <div className="form-check mb-2">
                    <input
                        type="checkbox"
                        className="form-check-input"
                        id="includeNumbers"
                        checked={numberAllowed}
                        onChange={() => setNumberAllowed((prev) => !prev)}
                    />
                    <label className="form-check-label" htmlFor="includeNumbers">
                        Include Numbers
                    </label>
                </div>
                <div className="form-check mb-4">
                    <input
                        type="checkbox"
                        className="form-check-input"
                        id="includeSymbols"
                        checked={charAllowed}
                        onChange={() => setCharAllowed((prev) => !prev)}
                    />
                    <label className="form-check-label" htmlFor="includeSymbols">
                        Include Special Characters
                    </label>
                </div>

                {/* Generate Button */}
                <div className="text-center">
                    <button
                        className="btn btn-primary"
                        onClick={PasswordGenerator}
                    >
                        🔄 Generate Password
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GeneratePassword;
