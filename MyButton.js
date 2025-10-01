import { Button } from 'react-native';

export default function MyButton() {
    return (
        <Button title="Derrube o crás"  onPress={() => alert('O cras foi derrubado')} />
    )
}
