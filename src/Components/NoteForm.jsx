import { useState } from "react";

const NoteForm = ({onAddNote}) => {

    const [title,setTitle] = useState('');
    const [category,setCategory] = useState ('html')
    const [content,setContent] = useState('');
    const [newCategory,setNewCategory] = useState('');

    const [categories,setCategories] = useState([
        'HTML',
        'CSS',
        'tailwindcss',
        'typeCript',
        'Git/Github',
        'JavaScript',
        'React',
        'Freizeit',
        'SQL',
        'Server',
        'Shortcuts'
    ]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if(title.trim() && content.trim()){
            const newNote = {
                id: Date.now(),
                title, 
                category, 
                content,
            };
            onAddNote(newNote);

            setTitle('');
            setCategory('html');
            setContent('');
        } else {
            alert('Please fill out all fields')
        }
    };
    
    const handleAddCategory = () => {
        if (newCategory.trim()&& !categories.includes(newCategory.trim())) {
            setCategories([...categories, newCategory.trim()]);
            setNewCategory('');
        } else {
            alert ('Plerase set a unique cagtegory');
        }
    };



    return (
        <>
            <form onSubmit={handleSubmit} className="space-y-6 p-6 bg-blue rounded-lg shadow-lg max-w-lg mx-auto">
                <div className="space-y-2">
                    <label htmlFor="title" className="block text-lg font-medium">Title</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="category" className="block text-lg font-medium">Category</label>
                    <select
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="border-2 w-full px-4 py-2 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    >
                        {categories.map((cat, index) => (
                            <option key={index} value={cat.toLowerCase()}>
                                {cat}
                            </option>
                        ))}
                    </select>

                    {/* Eingabefeld für neue Kategorie */}
                    <div className="mt-4">
                        <label htmlFor="newCategory" className="block text-lg font-medium">Add New Category</label>
                        <div className="flex items-center">
                            <input
                                type="text"
                                id="newCategory"
                                value={newCategory}
                                onChange={(e) => setNewCategory(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                                type="button"
                                onClick={handleAddCategory}
                                className="w-[100px] text-sm ml-2 px-4 py-2 bg-blue-400 text-white rounded-md hover:bg-blue-700"
                            >
                                Add Category
                            </button>
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="content" className="block text-lg font-medium">Content</label>
                    <textarea
                        id="content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows="8"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition duration-300"
                >
                    Add Note
                </button>
            </form>
        </>
    );
};

export default NoteForm;

