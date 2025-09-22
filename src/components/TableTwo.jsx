

const TableTwo = ({ cooked, min, calories }) => {
    return (
        <div>
            <div className='p-5'>

                <h3 className='text-xl font-bold text-center'>Currently cooking: {String(cooked.length).padStart(2, '0')}</h3>
                <div className='border mt-3'></div>

                <table className='text-[12px] font-medium text-[#666666]'>
                    <thead>
                        <tr>
                            <th className='p-2'>Name</th>
                            <th className='p-2'>Time</th>
                            <th className='p-2'>Calories</th>
                        </tr>
                    </thead>
                    <tbody className="text-center">

                        {
                            cooked.map(items => (
                                <tr key={items.id}>
                                    <td className='p-2'>{items.recipe_name}</td>
                                    <td className='p-2'>{items.preparing_time} Minutes</td>
                                    <td className='p-2'>{items.calories} calories</td>
                                </tr>
                            ))
                        }
                        <tr>
                            <td></td>
                            <td className='p-2'>Total Minutes = {min} Min</td>
                            <td className='p-2'>Total Calories = {calories} Cal</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

    )
}

export default TableTwo;