import { Router } from 'express';
import { AlbumController } from '../controllers/album';
import { validate } from '../middleware/validate.middleware';
import { albumZodSchema } from '../model/albums';

/**
 * @openapi
 * /albums:
 *   get:
 *     summary: List albums (public)
 *     tags: [Albums]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - { in: query, name: genre, schema: { type: string } }
 *       - { in: query, name: artist, schema: { type: string }, description: Artist _id }
 *       - { in: query, name: sort, schema: { type: string }, description: 'e.g. -releaseYear' }
 *       - { in: query, name: fields, schema: { type: string }, description: 'e.g. title,genre' }
 *       - { in: query, name: page, schema: { type: integer } }
 *       - { in: query, name: limit, schema: { type: integer } }
 *     responses:
 *       200:
 *         description: Albums with the artist filled in
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Album' }
 *       401:
 *         description: Missing or invalid API key
 *   post:
 *     summary: Create an album (login required)
 *     tags: [Albums]
 *     security:
 *       - ApiKeyAuth: []
 *         BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/AlbumInput' }
 *     responses:
 *       201: { description: 'Created' }
 *       400: { description: 'Validation failed' }
 *       401: { description: 'Missing, invalid or expired token' }
 *       404: { description: 'Artist not found' }
 * /albums/{id}:
 *   get:
 *     summary: Get one album (public)
 *     tags: [Albums]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses:
 *       200: { description: 'The album' }
 *       400: { description: 'Invalid id' }
 *       404: { description: 'Not found' }
 *   put:
 *     summary: Update an album (login required)
 *     tags: [Albums]
 *     security:
 *       - ApiKeyAuth: []
 *         BearerAuth: []
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/AlbumInput' }
 *     responses:
 *       200: { description: 'Updated' }
 *       400: { description: 'Validation failed or invalid id' }
 *       401: { description: 'Missing, invalid or expired token' }
 *       404: { description: 'Album or artist not found' }
 *   delete:
 *     summary: Delete an album (login required)
 *     tags: [Albums]
 *     security:
 *       - ApiKeyAuth: []
 *         BearerAuth: []
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses:
 *       200: { description: 'Deleted' }
 *       400: { description: 'Invalid id' }
 *       401: { description: 'Missing, invalid or expired token' }
 *       404: { description: 'Not found' }
 */

const router = Router();
const controller = new AlbumController();

router.get('/', controller.getAlbums);
router.get('/:id', controller.getAlbumById);
router.post('/', validate(albumZodSchema), controller.createAlbum);
router.put('/:id', validate(albumZodSchema), controller.updateAlbum);
router.delete('/:id', controller.deleteAlbum);

export default router;
