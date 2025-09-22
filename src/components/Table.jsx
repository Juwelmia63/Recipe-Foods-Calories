const Table = ({ cooking, handlePrepare }) => {
    return (
        <div className='p-5'>
            <h3 className='text-xl font-bold text-center'>Want to cook: {String(cooking.length).padStart(2, '0')}</h3>
            <div className='border mt-3'></div>

            <table className='text-[12px] font-medium text-[#666666] text-center'>
                <thead >
                    <tr>
                        <th></th>
                        <th className='p-2'>Name</th>
                        <th className='p-2'>Time</th>
                        <th className='p-2'>Calories</th>
                    </tr>
                </thead>
                <tbody className="text-center">
                    {
                        cooking.map((item, index) => (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td className='p-2'>{item.recipe_name}</td>
                                <td className='p-2'>{item.preparing_time} minutes</td>
                                <td className='p-2'>{item.calories} calories</td>
                                <td className='p-2'>
                                    <button onClick={() => handlePrepare(item, item.preparing_time, item.calories)} className='py-1 px-2 rounded-full text-black bg-green-400 text-sm font-medium'>Preparing</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default Table;
