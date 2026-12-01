import type { IActivityHandler } from "@vertigis/workflow/IActivityHandler";
import { FmeService, fmeApiRequest } from "../FmeService";

/** An interface that defines the inputs of the activity. */
export interface GetFmeWorkspaceParametersInputs {
    /**
     * @displayName FME Service
     * @description The FME service.
     * @required
     */
    service: FmeService;

    /**
     * @description The name of the repository containing the workspace.
     * @required
     */
    repository: string;

    /**
     * @description The name of the workspace. For example, `workspace.fmw`.
     * @required
     */
    workspace: string;
}

/** An interface that defines the outputs of the activity. */
export interface GetFmeWorkspaceParametersOutputs {
    /**
     * @description The workspace parameters.
     */
    result: {
        name: string;
        type: string;
        valueType?: string;
        prompt?: string;
        required?: boolean;
        /**
         * Password parameters may report null even when a default is configured.
         */
        defaultValue?: any | null;
        visibility?: string;
        choiceSettings?: {
            choices?: {
                value: any;
                display?: string;
            }[];
            choiceSet?: string;
        };
    }[];
}

/**
 * @displayName Get FME Workspace Parameters
 * @category FME
 * @description Gets all published parameters for a given FME workspace.
 * @clientOnly
 * @supportedApps EXB, GWV, GVH, WAB
 */
export class GetFmeWorkspaceParameters implements IActivityHandler {
    async execute(
        inputs: GetFmeWorkspaceParametersInputs
    ): Promise<GetFmeWorkspaceParametersOutputs> {
        const { repository, service, workspace } = inputs;
        if (!service) {
            throw new Error("service is required");
        }
        if (!repository) {
            throw new Error("repository is required");
        }
        if (!workspace) {
            throw new Error("workspace is required");
        }

        const result = await fmeApiRequest<
            GetFmeWorkspaceParametersOutputs["result"]
        >(
            service,
            `/workspaces/${encodeURIComponent(repository)}/${encodeURIComponent(
                workspace
            )}/parameters`
        );
        return { result };
    }
}
