export async function loadEmployees () {
    const response = await fetch('data/employees.json')
    const data = await response.json()
    return data
}