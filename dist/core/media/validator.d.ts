import MediaEntity from "./entity";
import { IMediaValidator } from "./interfaces";
export default class MediaValidator implements IMediaValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): MediaEntity;
}
//# sourceMappingURL=validator.d.ts.map