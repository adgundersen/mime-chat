
import { store } from "@/background/store";

interface PlatformAuthProtocol {
    key: string;
    crimata_id: string;
}

export const getAuthPayload = (): PlatformAuthProtocol => ({
    key: store.get('key'),
    crimata_id: store.get('crimataId')
});

