/**
 * Controllers to test subclass inheritance of parent routes (#91).
 */

import { Request, Response } from 'express';
import { OK } from 'http-status-codes';

import { Controller, Get } from '../../../lib/decorators';
import { assertRequest } from '../helpers';
import { HttpVerb } from '../../../lib/decorators/types';

// tslint:disable-next-line:max-classes-per-file
@Controller('api/pasta/v1')
export class InheritanceParentController {


    @Get('sauce')
    public getSauce(_req: Request, res: Response): Response {
        return res.status(OK).json({
            message: 'v1-sauce',
        });
    }


    @Get('fork')
    public getFork(_req: Request, res: Response): Response {
        return res.status(OK).json({
            message: 'v1-fork',
        });
    }
}

// tslint:disable-next-line:max-classes-per-file
@Controller('api/pasta/v2')
export class InheritanceChildController extends InheritanceParentController {


    @Get('sauce')
    public getSauce(_req: Request, res: Response): Response {
        return res.status(OK).json({
            message: 'v2-sauce',
        });
    }


    public static async validateAll(): Promise<void> {
        // Parent routes are untouched by the child's override
        await assertRequest('/api/pasta/v1/sauce', HttpVerb.GET, {
            body: {
                message: 'v1-sauce',
            },
            status: OK,
        });
        await assertRequest('/api/pasta/v1/fork', HttpVerb.GET, {
            body: {
                message: 'v1-fork',
            },
            status: OK,
        });
        // Overridden route uses child implementation
        await assertRequest('/api/pasta/v2/sauce', HttpVerb.GET, {
            body: {
                message: 'v2-sauce',
            },
            status: OK,
        });
        // Inherited route from parent is registered on child base path
        await assertRequest('/api/pasta/v2/fork', HttpVerb.GET, {
            body: {
                message: 'v1-fork',
            },
            status: OK,
        });
    }
}

// tslint:disable-next-line:max-classes-per-file
@Controller('/leading-slash')
export class LeadingSlashController {


    @Get('/path')
    public getPath(_req: Request, res: Response): Response {
        return res.status(OK).json({
            message: 'leading-slash',
        });
    }


    public static async validateAll(): Promise<void> {
        await assertRequest('/leading-slash/path', HttpVerb.GET, {
            body: {
                message: 'leading-slash',
            },
            status: OK,
        });
    }
}
